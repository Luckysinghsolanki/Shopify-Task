import { useState } from "react";
import {
  Page,
  Card,
  TextField,
  Button,
  Banner,
  BlockStack,
} from "@shopify/polaris";

export default function AnnouncementForm() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSave = async () => {
    setLoading(true);
    setSuccess(false);
    setError("");

    try {
      const response = await fetch("/api/announcements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) throw new Error("Failed to save");

      setSuccess(true);
      setText("");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Page title="Announcement Manager">
      <BlockStack gap="400">
        {success && (
          <Banner tone="success" title="Announcement saved and synced to store!" />
        )}
        {error && (
          <Banner tone="critical" title={error} />
        )}
        <Card>
          <BlockStack gap="400">
            <TextField
              label="Announcement Text"
              value={text}
              onChange={setText}
              placeholder="e.g. Sale 50% Off!"
              autoComplete="off"
            />
            <Button
              variant="primary"
              onClick={handleSave}
              loading={loading}
              disabled={!text.trim()}
            >
              Save
            </Button>
          </BlockStack>
        </Card>
      </BlockStack>
    </Page>
  );
}